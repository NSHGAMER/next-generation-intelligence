import { Router } from 'express';
import { getLandingData } from '../controllers/landingController';

const router = Router();

router.get('/data', getLandingData);

export default router;
