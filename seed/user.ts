import userService from "../src/services/userService.ts";
import { UserCreateInput } from "../src/generated/prisma/models/User.ts";

async function generateUser(count: number) {
    for (let i = 0; i < count; i++) {
        try {
            const unique = Math.random().toString(36).slice(-5);

            const dummyData: UserCreateInput = {
                username: `user_${unique}`,
                password: "password123",
                nickname: `유저_${unique}`,
                email: `user_${unique}@test.com`,
                phoneNumber: "010-1234-5678",
                gender: "MALE",
                role: "USER",
            };

            const result = await userService.createUser(dummyData);
            console.log(`[${i + 1}/${count}] "성공" / ${unique}`);
        } catch (error) {
            console.log(`[${i + 1}/${count}] "실패"`);
        }
    }
}

generateUser(300).then(() => {});