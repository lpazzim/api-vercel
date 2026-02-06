import { Injectable, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(private supabase: SupabaseService) {}

  private table() {
    return this.supabase.getClient().from('posts');
  }

  async create(dto: CreatePostDto) {
    const { data, error } = await this.table().insert(dto).select('*').single();

    if (error) throw error;
    return data;
  }

  async findAll() {
    const { data, error } = await this.table()
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async findOne(id: string) {
    const { data, error } = await this.table()
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw new NotFoundException();
    return data;
  }

  async update(id: string, dto: UpdatePostDto) {
    const { data, error } = await this.table()
      .update(dto)
      .eq('id', id)
      .select('*')
      .single();

    if (error) throw new NotFoundException();
    return data;
  }

  async remove(id: string) {
    const { error } = await this.table().delete().eq('id', id);

    if (error) throw new NotFoundException();
    return { deleted: true };
  }
}
