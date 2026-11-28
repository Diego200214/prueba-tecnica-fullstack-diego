import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const token = req.headers['x-token'];

    if (token !== 'mi-token-secreto') {
      throw new UnauthorizedException('Token inválido o no proporcionado');
    }

    next();
  }
}
