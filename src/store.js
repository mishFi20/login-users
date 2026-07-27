import { configureStore, combineReducers  } from '@reduxjs/toolkit'
import { 
  persistStore, 
  persistReducer,
  PERSIST,
  REHYDRATE,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';


import userReducer from './features/user/userSlice'
import postsReducer from './features/posts/postsSlice'

const rootReducer = combineReducers({
  user: userReducer,
  posts: postsReducer
})

const persistConfig = {
  key: 'root',
  storage: storage.default || storage || window.localStorage,
  whitelist: ['user'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
        serializableCheck: {
            ignoredActions: [PERSIST, REHYDRATE],
        },
    }),
})

const persistor = persistStore(store)

export { store, persistor }