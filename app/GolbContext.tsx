import { createContext, useContext } from 'react';

const GolbContext = createContext<GolbContextType>({} as GolbContextType);

export function useUser() {
  return useContext(GolbContext);
}

interface GolbContextType {
  // user: User | undefined;
  // isFetchingUser: boolean;
  // isFetchingUserError: boolean;
}

interface Props {
  children: React.ReactNode;
}

export function GolbProvider({ children }: Props) {
  // const { data: user, isPending: isFetchingUser, isError: isFetchingUserError } = useGetUser();

  const state: GolbContextType = {
    // user,
    // isFetchingUser,
    // isFetchingUserError,
  };

  return <GolbContext.Provider value={state}>{children}</GolbContext.Provider>;
}
