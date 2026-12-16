import postService from "../src/services/postService.ts";
import userService from "../src/services/userService.ts";
import { VoteCreateInput } from "../src/generated/prisma/models/Vote.ts";
import voteService from "../src/services/voteService.ts";
import prisma from "../src/config/prisma.ts";
import { User } from "../src/generated/prisma/client.ts";

// 모든 글에 대해서
// 임의의 사용자가 투표를 1번이나 2번에 랜덤으로 등록하게 하는 시딩 작업

async function seedVotes(count: number) {
    try {
        const { list: posts } = await postService.getPostList(undefined, 1, 30000);
        if (posts.length === 0) {
            console.log("조회된 게시글이 없습니다. 시딩을 종료합니다.");
            return;
        }
        const { list: users } = await userService.getUserList(1, 30000);
        const newUsers = users.filter(user => user.deletedAt === null);
        if (newUsers.length === 0) {
            console.log("투표 참여자로 지정할 사용자가 없습니다. 시딩을 종료합니다.");
            return;
        }

        for (const post of posts) {
            if (!post.option1Text || !post.option2Text) continue;
            // 하나의 글에 몇 번의 투표가 이루어 질지도 랜덤화 함
            // 문제는 이 투표 수가 사용자 수를 넘으면 안됨
            // 사용자가 60명, 800번을 반복 이라믄 안대

            const targetVoteCount = Math.min(Math.floor(Math.random() * count) + 5, newUsers.length);

            // 투표하는 사용자 목록을 먼저 준비할 것임
            // 장점1 : 데이터베이스에 절대 겹치지 않음 => 오류가 나지 않음
            // 장점2 : 위에서 정한 targetVoteCount 수 만큼 딱 맞게 투표가 등록됨
            const selectedUsers: User[] = [];
            while (selectedUsers.length < targetVoteCount) {
                const randomUser = newUsers[Math.floor(Math.random() * newUsers.length)];

                if (randomUser && !selectedUsers.includes(randomUser)) {
                    selectedUsers.push(randomUser);
                }
            }

            for (const selectedUser of selectedUsers) {
                try {
                    const dummyData: VoteCreateInput = {
                        option: Math.random() > 0.5 ? 2 : 1,
                        post: { connect: { id: post.id } },
                        user: { connect: { id: selectedUser.id } },
                    };

                    await voteService.createVote(dummyData);
                    console.log(
                        `투표 생성 완료 : 사용자 ID ${selectedUser.id}, 게시물 ID ${post.id}`,
                    );
                } catch (error) {
                    console.log(`투표 생성 실패 : 게시물 ID ${post.id}`);
                }
            }
        }
    } catch (error) {
        console.log("시딩 작업이 문제가 발생되어 종료되었습니다.");
    } finally {
        await prisma.$disconnect();
    }
}

seedVotes(50).then(() => {});
