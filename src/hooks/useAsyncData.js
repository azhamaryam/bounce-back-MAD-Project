import { useCallback, useEffect, useState } from 'react';

// Pass a stable function (such as one from repository.js).
export default function useAsyncData(loader) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  const reload = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const data = await loader();
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error });
    }
  }, [loader]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { ...state, reload };
}
