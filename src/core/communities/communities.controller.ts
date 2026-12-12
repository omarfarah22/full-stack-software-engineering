import { Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import { CommunitiesService } from './communities.service';
@Controller('api/communities')
export class CommunitiesController {
  constructor(private readonly service: CommunitiesService) {}
  @Get()
  findAll(@Query('search') search?: string) { return this.service.findAll(search); }
  @Get(':id')
  findOne(@Param('id') id: string) { return this.service.findOne(id); }
  @Post()
  create(@Body() body: { name: string; description: string; type: string }) { return this.service.create(body); }
}