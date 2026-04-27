import { ProfileModel } from "../identity/profile.model";

export class UserModel {
    id: string;
    userName: string;
    name: string;
    cpf: string;
    loginToken: string;
    email: string;
    emailConfirmed: boolean;
    securityStamp: string;
    lockoutEnabled: boolean;
    accessFailedCount: number;
    active: boolean;
    createDate: Date;
    modifieldDate: Date;
    profileId?: number;
    profile: ProfileModel;
    companyActived: string;
    nameCompanyActived: string;
    passwordHash: string;
}