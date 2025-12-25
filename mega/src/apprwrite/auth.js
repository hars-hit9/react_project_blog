import conf from "../conf.js";
import { Client, Account, Users, ID } from "appwrite";

export class AuthService {
    client = new Client();
    account;
    users;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);

        this.account = new Account(this.client);
        this.users = new Users(this.client);
    }

    async createAccount({ email, password, name }) {
        try {
            const user = await this.users.create(
                ID.unique(),
                email,
                password,
                name
            );

            if (user) {
                return this.login({ email, password });
            }

            return user;
        } catch (error) {
            throw error;
        }
    }

    async login({ email, password }) {
        try {
            return await this.account.createSession(email, password);
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            throw error;
        }
    }

    async logout() {
        try {
            await this.account.deleteSessions();
        } catch (error) {
            throw error;
        }
    }
}

const authService = new AuthService();
export default authService;
