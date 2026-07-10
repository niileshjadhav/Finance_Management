import { Injectable, NestInterceptor } from "@nestjs/common";
import { map, Observable } from "rxjs";

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: any, next: any): Observable<unknown> {
    return next.handle().pipe(
        map((data) => ({
            success: true,
            message: 'success',
            data: data,
            timestamp: new Date().toISOString(),
        }))
    );
  }
}