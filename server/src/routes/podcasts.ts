import { Router, Request, Response } from 'express';
import { getPodcastById } from '../data/data';

const router = Router();

router.get('/:id', (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params;
  const podcast = getPodcastById(id);

  if (!podcast) {
    res.status(404).json({ error: `Podcast id:${id} not found` });
    return;
  }

  res.json({
    id: podcast.id,
    segments: podcast.segments,
  });
});

export default router;
