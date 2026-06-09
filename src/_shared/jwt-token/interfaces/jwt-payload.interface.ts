// import { UserType } from "src/users/enums/userType.enum";

import { UserType } from "src/users/enums/user-type.enum";

export interface TokenPayload{
    id: string;
    username: string;
    email: string;
    userType: UserType;
}