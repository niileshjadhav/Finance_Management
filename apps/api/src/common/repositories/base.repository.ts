import {
  DeepPartial,
  FindManyOptions,
  FindOneOptions,
  Repository,
} from 'typeorm';

export abstract class BaseRepository<T extends object> {
  constructor(protected readonly repository: Repository<T>) {}

  create(entity: DeepPartial<T>): T {
    return this.repository.create(entity);
  }

  save(entity: DeepPartial<T>): Promise<T> {
    return this.repository.save(entity);
  }

  find(options?: FindManyOptions<T>) {
    return this.repository.find(options);
  }

  findOne(options: FindOneOptions<T>) {
    return this.repository.findOne(options);
  }

  delete(id: string) {
    return this.repository.softDelete(id);
  }

  restore(id: string) {
    return this.repository.restore(id);
  }
}