// ** import state management:
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import store, { Presistor } from "../store";

const Providers = (props) => {
  return (
    <Provider store={store}>
      <PersistGate
        loading={
          <div className="flex min-h-screen items-center justify-center bg-canvas dark:bg-slate-950">
            <div
              className="h-10 w-10 animate-spin rounded-full border-4 border-sage-100 border-t-sage-500"
              aria-label="Loading saved session"
            />
          </div>
        }
        persistor={Presistor}
      >
        {props.children}
      </PersistGate>
    </Provider>
  );
};

export default Providers;
