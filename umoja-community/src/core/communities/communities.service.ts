import { Injectable, NotFoundException } from '@nestjs/common';
import { Community } from './community.interface';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];
  private nextId = 1;

  findAll(search?: string): Community[] {
    if (!search) {
      return this.communities;
    }
    return this.communities.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase()),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((c) => c.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id ${id} not found`);
    }
    return community;
  }

  create(data: { name: string; description: string; type: string }): Community {
    const community: Community = {
      id: String(this.nextId++),
      name: data.name,
      description: data.description,
      type: data.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}