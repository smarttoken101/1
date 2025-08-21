import { Request, Response } from 'express';
import clerk from '../config/clerk';
import db from '../config/database';

/**
 * @description Handles user login and retrieves user from database
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { userId } = req.auth;
    const user = await db('users').where({ clerk_id: userId }).first();

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.status(200).json({ user });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

/**
 * @description Synchronizes user data from Clerk webhook to the database
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 */
export const syncUser = async (req: Request, res: Response) => {
  try {
    const { id, email_addresses } = req.body.data;
    const email = email_addresses[0]?.email_address;

    if (!email) {
      return res.status(400).json({ error: 'Email address is required' });
    }

    const user = await db('users').where({ clerk_id: id }).first();

    if (user) {
      await db('users').where({ clerk_id: id }).update({ email });
    } else {
      await db('users').insert({ clerk_id: id, email });
    }

    res.status(200).send('OK');
  } catch (error) {
    console.error('User sync error:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
