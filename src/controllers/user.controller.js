import prisma from "../lib/prisma.js";

export const searchUsers = async (req, res) => {
  try {
    const search = req.query.search || "";
    console.log('search:', search);

    const users = await prisma.user.findMany({
      where: {
        AND: [
          {
            id: {
              not: req.user.id,
            },
          },
          {
            OR: [
              {
                name: {
                  contains: search,
                },
              },
              {
                email: {
                  contains: search,
                },
              },
            ],
          },
        ],
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
      take: 20,
    });

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};