import {compose} from '@shared/lib/compose';

import {withNavigation} from './withNavigation';
import {withStore} from './withStore';

export const withProviders = compose(withStore, withNavigation);
