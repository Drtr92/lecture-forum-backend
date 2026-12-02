import prisma from "../config/prisma.ts";
import { CategoryCreateInput, CategoryUpdateInput } from "../generated/prisma/models/Category.ts";
import { CategoryState } from "../generated/prisma/enums.ts";

const createCategory = async (data: CategoryCreateInput) => {
    return await prisma.category.create({
        data,
    });
};

const updateCategory = async (id: number, data: CategoryUpdateInput) => {
    // UPDATE category SET name = '무엇무엇' WHERE id - 2;

    // data 라는 매개변수에 { name: '뭐뭐' }
    // update 메소드도 create와 마찬가지로, 업데이트가 "끝난" category
    return await prisma.category.update({
        data,
        where: {
            id,
        },
    });
};

const toggleCategoryStatus = async (id: number) => {
    // id 값으로 조회해서 category 정보를 가져오고
    // SELECT 쿼리는 prisma의 어떤 메서드?
    // SELECT * FROM category WHERE id = 2
    const category = await prisma.category.findUnique({
        where: {
            id,
        },
    });
    if (!category) {
        throw new Error("CATEGORY_NOT_FOUND");
    }

    // status 를 반대로 업데이트 하는 일
    const newStatus =
        category.status === CategoryState.ACTIVE ? CategoryState.INACTIVE : CategoryState.ACTIVE;

    // UPDATE category SET status = ${newStatus} ..작성중
    return prisma.category.update({
        data: {
            status: newStatus,
        },
        where: {
            id,
        },
    });
};

export default {
    createCategory,
    updateCategory,
    toggleCategoryStatus,
};
