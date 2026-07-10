import { Column } from "typeorm";
import { BaseEntity } from "./base.entity";

export abstract class AuditEntity extends BaseEntity {
    @Column({
        name: 'created_by',
        type: 'uuid',
        nullable: true
    })
    createdBy?: string | null;

    @Column({
        name: 'updated_by',
        type: 'uuid',
        nullable: true
    })
    updatedBy?: string | null;
}