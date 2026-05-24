import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Score {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    wpm: number;

    @Column()
    accuracy: number;

    @CreateDateColumn()
    created_at: Date;

    @ManyToOne(() => User, (user) => user.scores, {
        onDelete: 'CASCADE'
    })
    user: User;
}