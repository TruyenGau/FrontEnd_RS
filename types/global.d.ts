export {};

declare global {
  interface IBackendRes<T> {
    error?: string | string[];
    message: string;
    statusCode: number | string;
    data?: T;
  }

  interface IModelPaginate<T> {
    meta: {
      current: number;
      pageSize: number;
      pages: number;
      total: number;
    };
    result: T[];
  }

  interface ILogin {
    access_token: string;
    user: {
      email: string;
      phone: string;
      fullName: string;
      role: string;
      avatar: string;
      id: string;
    };
  }
  interface IRegister {
    _id: string;
    email: string;
    fullName: string;
  }

  interface IUser {
    email: string;
    phone: string;
    fullName: string;
    role: string;
    avatar: string;
    id: string;
  }
  interface IFetchAccount {
    user: IUser;
  }

  interface IUserTable {
    _id: string;
    email: string;
    phone: string;
    fullName: string;
    role: string;
    avatar: string;
    isActive: boolean;
    createdAt: Date;
    updated: Date;
  }
  interface IResponseImport {
    countSuccess: number;
    countError: number;
    detail: any;
  }

  interface IHistory {
    _id: string;
    name: string;
    address: string;
    type: string;
    email: string;
    phone: string;
    userId: string;
    detail: [
      {
        bookName: string;
        quantity: number;
        _id: string;
      }
    ];
    totalPrice: number;
    paymentStatus: string;
    paymentRef: string;
    createdAt: string;
    updatedAt: string;
    __v: 0;
  }
}
