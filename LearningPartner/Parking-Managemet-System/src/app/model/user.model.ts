export class UserModel {
    emailId!: string;
    password!: string;

    constructor() {
        this.emailId = '';
        this.password = '';
    }
}

export interface UserInterface {
    userId: number
    emailId: string
    password: string
    createdDate: string
    projectName: string
    fullName: string
    mobileNo: string
    extraId: number
}

export interface ResponseModel {
    message: string
    result: boolean
    data: string
}

export interface SiteInterface {
    siteId: number
    clientId: number
    siteName: string
    siteCity: string
    siteAddress: string
    sitePinCode: string
    totalBuildings: number
    createdDate: string
}
