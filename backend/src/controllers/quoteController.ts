import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';

const prisma = new PrismaClient();

export const createQuote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { content, author } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    if (!content) {
      res.status(400).json({ error: 'Content is required' });
      return;
    }

    const quote = await prisma.quote.create({
      data: {
        content,
        author: author || null,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        likes: true,
      },
    });

    res.status(201).json({ quote });
  } catch (error) {
    console.error('Create quote error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getAllQuotes = async (req: Request, res: Response): Promise<void> => {
  try {
    const quotes = await prisma.quote.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        likes: {
          select: {
            userId: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const quotesWithLikeCount = quotes.map((quote) => ({
      ...quote,
      likeCount: quote.likes.length,
    }));

    res.status(200).json({ quotes: quotesWithLikeCount });
  } catch (error) {
    console.error('Get quotes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getMyQuotes = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const quotes = await prisma.quote.findMany({
      where: { userId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        likes: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    const quotesWithLikeCount = quotes.map((quote) => ({
      ...quote,
      likeCount: quote.likes.length,
    }));

    res.status(200).json({ quotes: quotesWithLikeCount });
  } catch (error) {
    console.error('Get my quotes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const updateQuote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { content, author } = req.body;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const existingQuote = await prisma.quote.findUnique({
      where: { id },
    });

    if (!existingQuote) {
      res.status(404).json({ error: 'Quote not found' });
      return;
    }

    if (existingQuote.userId !== userId) {
      res.status(403).json({ error: 'Not authorized to update this quote' });
      return;
    }

    const quote = await prisma.quote.update({
      where: { id },
      data: {
        content,
        author: author || null,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        likes: true,
      },
    });

    res.status(200).json({ quote });
  } catch (error) {
    console.error('Update quote error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const deleteQuote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const existingQuote = await prisma.quote.findUnique({
      where: { id },
    });

    if (!existingQuote) {
      res.status(404).json({ error: 'Quote not found' });
      return;
    }

    if (existingQuote.userId !== userId) {
      res.status(403).json({ error: 'Not authorized to delete this quote' });
      return;
    }

    await prisma.quote.delete({
      where: { id },
    });

    res.status(200).json({ message: 'Quote deleted successfully' });
  } catch (error) {
    console.error('Delete quote error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const toggleLike = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const existingLike = await prisma.like.findUnique({
      where: {
        userId_quoteId: {
          userId,
          quoteId: id,
        },
      },
    });

    if (existingLike) {
      await prisma.like.delete({
        where: { id: existingLike.id },
      });
      res.status(200).json({ message: 'Quote unliked', liked: false });
    } else {
      await prisma.like.create({
        data: {
          userId,
          quoteId: id,
        },
      });
      res.status(200).json({ message: 'Quote liked', liked: true });
    }
  } catch (error) {
    console.error('Toggle like error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getUserStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    const quotesCount = await prisma.quote.count({
      where: { userId },
    });

    const totalLikes = await prisma.like.count({
      where: {
        quote: {
          userId,
        },
      },
    });

    res.status(200).json({
      stats: {
        quotesCount,
        totalLikes,
      },
    });
  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
