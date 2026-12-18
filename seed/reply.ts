import postService from "../src/services/postService.ts";
import userService from "../src/services/userService.ts";
import { ReplyCreateInput } from "../src/generated/prisma/models/Reply.ts";
import replyService from "../src/services/replyService.ts";
import prisma from "../src/config/prisma.ts";


const mockReplyList = [
    "이건 솔직히 논란의 여지가 없다 ㅋㅋㅋ 무조건 1번이지!",
    "2번 고른 사람들은 진짜 알못인가... 진지하게 이해가 안 가네",
    "진지하게 과학적 근거를 대자면 1번이 맞음. 반박 시 내 말이 다 맞음",
    "아니 2번이 진리인데 왜 표가 이거밖에 안 나옴? 집단 지성 다 죽었냐?",
    "중립 기어 박으려다가 1번 진영 논리보고 감탄해서 바로 1번 찍고 갑니다",
    "와 실시간으로 투표 결과 박빙인거 봐라 ㅋㅋㅋ 전장 웅장해진다",
    "오늘도 평화로운 대난투 전장... 난 외롭게 2번에 한 표 던진다",
    "1번 고른 형들 나중에 나랑 키보드로 한판 더 뜨자",
    "이건 가치관의 차이라 정답이 없지만, 어쨌든 내 선택은 2번임.",
    "와... 댓글 창 보러 들어왔는데 예상대로 혼돈의 카오스네 ㅋㅋㅋ",
    "다들 진정해... 어차피 내일 출근해야 되잖아...",
    "이 토론 올린 사람 칭찬해. 간만에 도파민 터지는 주제네.",
];

// 누가 / 어떤 / 게시글 에 댓글을 등록
// 1. 어떤 사용자 (userId)   => userService.getUserList()
// 2. 어떤 게시글 (postId)   => postService.getPostList()
// 3. 댓글 내용 (content)   =>
// await replyService.createReply

async function seedReply(count: number) {
    try {
        const { list: posts } = await postService.getPostList(undefined, 1, 30000);
        if (posts.length === 0) {
            console.log("조회된 게시글이 없습니다. 시딩을 종료합니다.");
            return;
        }

        const { list: users } = await userService.getUserList(1, 30000);
        const newUsers = users.filter(user => user.deletedAt === null);
        if (newUsers.length === 0) {
            console.log("작성자로 지정할 사용자가 없습니다. 시딩을 종료합니다.");
            return;
        }
        for (const post of posts) {
            const targetReplyCount = Math.floor(Math.random() * count) + 1;
            for (let i = 0; i < targetReplyCount; i++) {
                const comments = mockReplyList[Math.floor(Math.random() * mockReplyList.length)];
                if (!comments) {
                    break;
                }
                const commenters = newUsers[Math.floor(Math.random() * newUsers.length)];
                if (!commenters) {
                    break;
                }

                const dummyData: ReplyCreateInput = {
                    user: { connect: { id: commenters.id } },
                    post: { connect: { id: post.id } },
                    content: comments,
                };

                try {
                    await replyService.createReply(dummyData);
                    console.log(
                        `[${i + 1}/${targetReplyCount}] 게시글:ID(${post.id})에 댓글 생성 성공`,
                    );
                } catch (error) {
                    console.log(
                        `[${i + 1}/${targetReplyCount}] 댓글 생성 실패 (게시글 ${post.id})`,
                        error,
                    );
                }
            }
        }
    } catch (error) {
        console.log("시딩 작업 중 오류가 발생되었습니다.");
    } finally {
        await prisma.$disconnect();
    }
}

seedReply(30).then(() => {});