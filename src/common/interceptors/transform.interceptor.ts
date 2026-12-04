import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  data: T;
  meta?: Meta;
}

export interface Meta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<
  T,
  Response<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    return next.handle().pipe(
      map((response) => {
        const isPaginated =
          response !== null &&
          typeof response === 'object' &&
          !Array.isArray(response) &&
          'data' in response &&
          'meta' in response;

        return {
          data: isPaginated ? response.data : response,
          ...(isPaginated ? { meta: response.meta } : {}),
        };
      }),
    );
  }
}
