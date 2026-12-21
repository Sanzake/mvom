import {
	Column,
	CreateDateColumn,
	DeleteDateColumn,
	Entity,
	PrimaryGeneratedColumn,
} from "typeorm";

@Entity()
export class Log {
	@PrimaryGeneratedColumn({ primaryKeyConstraintName: "log_pkey" })
	id: number;

	@Column()
	content: string;

	@CreateDateColumn()
	createdAt: Date;

	@DeleteDateColumn()
	deletedAt: Date | null;
}
