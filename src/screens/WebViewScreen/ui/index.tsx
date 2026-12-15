import React, {useEffect, useRef, useState} from 'react';
import {Pressable, View} from 'react-native';
import WebView, {WebViewNavigation} from 'react-native-webview';
import type {
  ShouldStartLoadRequest,
  WebViewErrorEvent,
  WebViewNavigationEvent,
} from 'react-native-webview/lib/WebViewTypes';

import NetInfo from '@react-native-community/netinfo';
import {RouteProp, useNavigation, useRoute} from '@react-navigation/native';

import {RootStackParamList} from '@shared/config/types/navigation/RootStackParams';
import {COLORS} from '@shared/constants/colors';
import {ProgressBar} from '@shared/ui/atoms/ProgressBar';
import {Text} from '@shared/ui/atoms/Text';
import {WebViewNavBar} from '@shared/ui/molecules/WebViewNavBar';
import {StateMessage} from '@shared/ui/organisms/StateMessage';
import {ScreenContainer} from '@shared/ui/templates/ScreenContainer';

import {useStyles} from './styles';

type WebViewRouteProp = RouteProp<RootStackParamList, 'WebViewScreen'>;
type LoadIssue = 'offline' | 'load-error' | null;

const HIDE_DELAY_MS = 320;
const REVEAL_DELAY_MS = 100;
const RECOVERY_FAIL_SAFE_MS = 450;

const isHttpUrl = (value: string) =>
  value.startsWith('http://') || value.startsWith('https://');

const extractHttpUrl = (value: string): string | null => {
  if (isHttpUrl(value)) {
    return value;
  }

  if (!value.startsWith('intent:')) {
    return null;
  }

  const fallbackMatch = value.match(/S\.browser_fallback_url=([^;]+)/);
  if (fallbackMatch?.[1]) {
    return decodeURIComponent(fallbackMatch[1]);
  }

  const schemeMatch = value.match(/;scheme=([^;]+)/);
  const pathMatch = value.match(/^intent:\/\/([^#]+)/);
  if (schemeMatch?.[1] && pathMatch?.[1]) {
    return `${schemeMatch[1]}://${pathMatch[1]}`;
  }

  return null;
};

const ISSUE_COPY: Record<
  Exclude<LoadIssue, null>,
  {title: string; description: string}
> = {
  offline: {
    title: 'No connection',
    description: 'Check your internet and tap Retry.',
  },
  'load-error': {
    title: 'Failed to load page',
    description: 'Something went wrong while loading. Please try again.',
  },
};

export const WebViewScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<WebViewRouteProp>();
  const styles = useStyles();
  const webViewRef = useRef<WebView>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const recoveryFailSafeRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const isConnectedRef = useRef(true);
  const loadIssueRef = useRef<LoadIssue>(null);
  const hasLoadedOnceRef = useRef(false);
  const isAwaitingRecoveryRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [isProgressVisible, setIsProgressVisible] = useState(true);
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const [loadIssue, setLoadIssue] = useState<LoadIssue>(null);
  const [isContentVisible, setIsContentVisible] = useState(false);
  const [isAwaitingRecovery, setIsAwaitingRecovery] = useState(false);
  const [webViewKey, setWebViewKey] = useState(0);

  const {url, title = 'Browser'} = route.params;
  const hasIssue = loadIssue !== null;
  const issueCopy = loadIssue ? ISSUE_COPY[loadIssue] : null;

  const updateLoadIssue = (issue: LoadIssue) => {
    loadIssueRef.current = issue;
    setLoadIssue(issue);
  };

  const shouldIgnoreLoadEvent = () =>
    Boolean(loadIssueRef.current) && !isAwaitingRecoveryRef.current;

  const clearHideTimer = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const clearRevealTimer = () => {
    if (revealTimerRef.current) {
      clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  };

  const clearRecoveryFailSafe = () => {
    if (recoveryFailSafeRef.current) {
      clearTimeout(recoveryFailSafeRef.current);
      recoveryFailSafeRef.current = null;
    }
  };

  const finishRecoveryAsError = () => {
    clearHideTimer();
    clearRevealTimer();
    clearRecoveryFailSafe();
    isAwaitingRecoveryRef.current = false;
    setIsAwaitingRecovery(false);
    webViewRef.current?.stopLoading();
    setIsContentVisible(false);
    setIsProgressVisible(false);
    setProgress(0);
    updateLoadIssue(isConnectedRef.current ? 'load-error' : 'offline');
  };

  const scheduleRecoveryFailSafe = () => {
    if (!isAwaitingRecoveryRef.current) {
      return;
    }

    clearRecoveryFailSafe();
    recoveryFailSafeRef.current = setTimeout(() => {
      recoveryFailSafeRef.current = null;
      if (isAwaitingRecoveryRef.current) {
        finishRecoveryAsError();
      }
    }, RECOVERY_FAIL_SAFE_MS);
  };

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const isConnected =
        state.isConnected !== false && state.isInternetReachable !== false;

      isConnectedRef.current = isConnected;

      if (!isConnected) {
        clearRecoveryFailSafe();
        isAwaitingRecoveryRef.current = false;
        setIsAwaitingRecovery(false);
        updateLoadIssue('offline');
        setIsContentVisible(false);
        setIsProgressVisible(false);
        setProgress(0);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
      if (revealTimerRef.current) {
        clearTimeout(revealTimerRef.current);
      }
      if (recoveryFailSafeRef.current) {
        clearTimeout(recoveryFailSafeRef.current);
      }
    };
  }, []);

  const scheduleHide = () => {
    clearHideTimer();
    hideTimerRef.current = setTimeout(() => {
      setIsProgressVisible(false);
      setProgress(0);
      hideTimerRef.current = null;
    }, HIDE_DELAY_MS);
  };

  const revealContent = () => {
    if (shouldIgnoreLoadEvent()) {
      return;
    }

    if (!isConnectedRef.current) {
      finishRecoveryAsError();
      return;
    }

    clearRecoveryFailSafe();
    isAwaitingRecoveryRef.current = false;
    setIsAwaitingRecovery(false);
    updateLoadIssue(null);
    hasLoadedOnceRef.current = true;
    setIsContentVisible(true);
    setProgress(1);
    scheduleHide();
  };

  const scheduleReveal = () => {
    clearRevealTimer();
    revealTimerRef.current = setTimeout(() => {
      revealTimerRef.current = null;
      revealContent();
    }, REVEAL_DELAY_MS);
  };

  const handleLoadStart = () => {
    if (shouldIgnoreLoadEvent()) {
      return;
    }

    if (!isConnectedRef.current) {
      isAwaitingRecoveryRef.current = false;
      setIsAwaitingRecovery(false);
      updateLoadIssue('offline');
      setIsContentVisible(false);
      setIsProgressVisible(false);
      setProgress(0);
      return;
    }

    clearHideTimer();
    clearRevealTimer();
    clearRecoveryFailSafe();

    if (!hasLoadedOnceRef.current) {
      setIsContentVisible(false);
    }
    setProgress(0.05);
    setIsProgressVisible(true);
  };

  const handleLoadProgress = (event: {nativeEvent: {progress: number}}) => {
    if (shouldIgnoreLoadEvent()) {
      return;
    }

    const nextProgress = Math.min(Math.max(event.nativeEvent.progress, 0), 1);

    if (nextProgress < 1) {
      clearHideTimer();
      setProgress(Math.max(nextProgress, 0.05));
      setIsProgressVisible(true);
      return;
    }

    setProgress(1);
    scheduleHide();

    if (isAwaitingRecoveryRef.current) {
      scheduleRecoveryFailSafe();
    }
  };

  const handleLoad = (_event: WebViewNavigationEvent) => {
    if (shouldIgnoreLoadEvent()) {
      return;
    }

    clearRecoveryFailSafe();
    setProgress(1);
    scheduleReveal();
  };

  const handleLoadEnd = (event: WebViewNavigationEvent | WebViewErrorEvent) => {
    if (shouldIgnoreLoadEvent()) {
      return;
    }

    if ('code' in event.nativeEvent) {
      finishRecoveryAsError();
      return;
    }

    if (isAwaitingRecoveryRef.current) {
      scheduleRecoveryFailSafe();
    }
  };

  const handleError = (event?: {preventDefault: () => void}) => {
    event?.preventDefault();
    finishRecoveryAsError();
  };

  const handleHttpError = (event: {nativeEvent: {statusCode: number}}) => {
    if (event.nativeEvent.statusCode >= 400) {
      finishRecoveryAsError();
    }
  };

  const handleRetry = () => {
    if (isAwaitingRecoveryRef.current) {
      return;
    }

    if (!isConnectedRef.current) {
      finishRecoveryAsError();
      return;
    }

    clearHideTimer();
    clearRevealTimer();
    clearRecoveryFailSafe();
    isAwaitingRecoveryRef.current = true;
    setIsAwaitingRecovery(true);
    hasLoadedOnceRef.current = false;
    setIsContentVisible(false);
    setProgress(0.05);
    setIsProgressVisible(true);
    setCanGoBack(false);
    setCanGoForward(false);
    setWebViewKey(prev => prev + 1);
  };

  const handleNavigationStateChange = (navState: WebViewNavigation) => {
    setCanGoBack(navState.canGoBack);
    setCanGoForward(navState.canGoForward);
  };

  const handleWebViewGoBack = () => {
    if (!canGoBack) {
      return;
    }
    webViewRef.current?.goBack();
  };

  const handleWebViewGoForward = () => {
    if (!canGoForward) {
      return;
    }
    webViewRef.current?.goForward();
  };

  const navigateInsideWebView = (targetUrl: string) => {
    webViewRef.current?.injectJavaScript(
      `window.location.href = ${JSON.stringify(targetUrl)}; true;`,
    );
  };

  const handleShouldStartLoadWithRequest = (
    request: ShouldStartLoadRequest,
  ) => {
    const requestUrl = request.url;

    if (isHttpUrl(requestUrl) || requestUrl === 'about:blank') {
      return true;
    }

    const httpUrl = extractHttpUrl(requestUrl);
    if (httpUrl) {
      navigateInsideWebView(httpUrl);
    }

    return false;
  };

  const handleOpenWindow = (event: {nativeEvent: {targetUrl: string}}) => {
    const targetUrl = event.nativeEvent.targetUrl;
    const httpUrl = extractHttpUrl(targetUrl);

    if (httpUrl) {
      navigateInsideWebView(httpUrl);
    }
  };

  return (
    <ScreenContainer contentStyle={styles.content}>
      <View style={styles.wrapper}>
        <View style={styles.header}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}>
            <Text fontWeight="600" color={COLORS.text.accent}>
              Close
            </Text>
          </Pressable>
          <Text
            fontSize={16}
            fontWeight="600"
            numberOfLines={1}
            style={styles.headerTitle}>
            {title}
          </Text>
          <View style={styles.headerSpacer} />
        </View>

        <WebViewNavBar
          canGoBack={canGoBack && !hasIssue}
          canGoForward={canGoForward && !hasIssue}
          onGoBack={handleWebViewGoBack}
          onGoForward={handleWebViewGoForward}
        />

        <View style={styles.webViewContainer}>
          <WebView
            key={webViewKey}
            ref={webViewRef}
            source={{uri: url}}
            style={styles.webView(isContentVisible && !hasIssue ? 1 : 0)}
            startInLoadingState={false}
            setSupportMultipleWindows={false}
            originWhitelist={['http://*', 'https://*', 'about:blank']}
            onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
            onOpenWindow={handleOpenWindow}
            onLoadStart={handleLoadStart}
            onLoadProgress={handleLoadProgress}
            onLoad={handleLoad}
            onLoadEnd={handleLoadEnd}
            onError={handleError}
            onHttpError={handleHttpError}
            onNavigationStateChange={handleNavigationStateChange}
          />

          <View style={styles.progressOverlay} pointerEvents="none">
            <ProgressBar
              progress={progress}
              visible={isProgressVisible && (!hasIssue || isAwaitingRecovery)}
              color={COLORS.icons.primary}
              trackColor={COLORS.strokes.default}
              height={3}
            />
          </View>

          {hasIssue && issueCopy ? (
            <View style={styles.issueOverlay}>
              <StateMessage
                title={issueCopy.title}
                description={issueCopy.description}
                actionLabel="Retry"
                onActionPress={handleRetry}
                isActionLoading={isAwaitingRecovery}
              />
            </View>
          ) : null}
        </View>
      </View>
    </ScreenContainer>
  );
};
