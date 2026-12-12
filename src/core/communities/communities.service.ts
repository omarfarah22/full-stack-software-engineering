import { Injectable, NotFoundException } from '@nestjs/common';
export type Community = { id: string; name: string; description: string; type: string; createdAt: Date; };
@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];
  private nextId = 1;
  findAll(search?: string): Community[] {
    if (!search) return this.communities;
    const lower = search.toLowerCase();
    return this.communities.filter((c) => c.name.toLowerCase().includes(lower));
  }
  findOne(id: string): Community {
    const found = this.communities.find((c) => c.id === id);
    if (!found) throw new NotFoundException('Community ' + id + ' not found');
    return found;
  }
  create(data: { name: string; description: string; type: string }): Community {
    const community: Community = { id: String(this.nextId++), name: data.name, description: data.description, type: data.type, createdAt: new Date() };
    this.communities.push(community);
    return community;
  }
}