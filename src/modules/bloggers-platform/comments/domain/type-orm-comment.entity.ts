import { Entity, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { BaseDBEntity } from '../../../../core/postgres_db_entities/baseDBEntity';
import { Post } from '../../posts/domain/type-orm-post.entity';
import { User } from '../../../user-accounts/domain/type-orm-user.entity';

@Entity('comments')
export class Comment extends BaseDBEntity {
    @Column({ type: 'varchar', length: 300, nullable: false })
    content: string;

    @Column({ name: 'post_id', type: 'uuid', nullable: false })
    @Index()
    post_id: string;

    @Column({ name: 'user_id', type: 'uuid', nullable: false })
    user_id: string;

    @Column({ name: 'likes_count', type: 'int', default: 0, nullable: false })
    likes_count: number = 0;

    @Column({ name: 'dislikes_count', type: 'int', default: 0, nullable: false })
    dislikes_count: number = 0;

    // связь с постом
    @ManyToOne(() => Post, /*(post) => post.comments,*/ { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'post_id', referencedColumnName: 'id' })
    post: Post;

    // связь с юзверем
    @ManyToOne(() => User, /*(user) => user.comments,*/ { onDelete: 'CASCADE' })
    @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
    user: User;
}