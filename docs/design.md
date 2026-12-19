# Umoja Community - Design Document

## 1. User Stories
- As a visitor, I want to see all communities so I can find one to join.
- As a visitor, I want to search communities by name so I can find them faster.
- As a member, I want to view one community details so I can see its description and type.
- As an admin, I want to create a new community so members can join it.
- As a member, I want to join a community so I can participate in it.
- As an admin, I want to manage members so I can remove or promote them.
- As a member, I want to create posts in my community so I can share updates.

## 2. Roles
There are two levels of roles.

**System Roles:**
- **Admin**: Can create communities, manage all users, delete any content.
- **Member**: Can join communities, create posts, comment.

**Community Roles:**
- **Community Admin**: Owner of one specific community, can manage its members.
- **Community Member**: Joined that community, can post and comment inside it.

## 3. Entities

**User**
- id, name, email, password, systemRole, createdAt

**Community**
- id, name, description, type, createdBy, createdAt

**Membership**
- id, userId, communityId, communityRole, joinedAt

**Post**
- id, communityId, authorId, title, content, createdAt

**Comment**
- id, postId, authorId, content, createdAt

## 4. API

| Method | Endpoint | Description | Access |
| --- | --- | --- | --- |
| GET | /api/communities | List all communities, optional ?search= | Public |
| GET | /api/communities/:id | Get one community by id | Public |
| POST | /api/communities | Create a new community | Admin |
| POST | /api/communities/:id/join | Join a community | Member |
| GET | /api/communities/:id/posts | List posts in a community | Member |
| POST | /api/communities/:id/posts | Create a post | Member |