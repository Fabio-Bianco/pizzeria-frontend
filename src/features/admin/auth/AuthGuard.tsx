import { Alert, Center, Loader } from '@mantine/core';
import { Navigate, Outlet } from 'react-router-dom';
import { useMeQuery } from '../../../api/queries/auth';

export const AuthGuard = () => {
  const { data, isPending, isError } = useMeQuery();

  if (isPending) {
    return (
      <Center h="100vh">
        <Loader />
      </Center>
    );
  }
  if (isError) {
    return <Alert color="red">Impossibile verificare la sessione.</Alert>;
  }
  if (data === null) {
    return <Navigate to="/admin/login" replace />;
  }
  return <Outlet />;
};
