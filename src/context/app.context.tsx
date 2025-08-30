import { fetchAccountApi } from "../components/util/api";
import { createContext, useContext, useEffect, useState } from "react";

interface IUser {
    email: string;
    name: string;
    address: string;
    role: string;
    _id: string;

}
interface IAppContext {
    setUser: (v: IUser | null) => void;
    user: IUser | null;
}

const CurrentAppContext = createContext<IAppContext | null>(null);

type TProps = {
    children: React.ReactNode
}

export const AppProvider = (props: TProps) => {
    const [user, setUser] = useState<IUser | null>(null);


    useEffect(() => {
        const fetchAccount = async () => {
            const res = await fetchAccountApi();
            if (res) {
                setUser(res.data);
            }
            console.log("resddfdf", res);
        }

        fetchAccount();
    }, [])
    console.log("user", user);
    return (
        <>
            <CurrentAppContext.Provider value={{
                user, setUser
            }}>
                {props.children}
            </CurrentAppContext.Provider>

        </>

    );
};

export const useCurrentApp = () => {
    const currentAppContext = useContext(CurrentAppContext);

    if (!currentAppContext) {
        throw new Error(
            "useCurrentApp has to be used within <CurrentAppContext.Provider>"
        );
    }

    return currentAppContext;
};

