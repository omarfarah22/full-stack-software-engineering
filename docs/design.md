\# Community Platform - Design Document



\## 1. User Stories

1\. As a resident, I want to browse all communities, so that I can find one to join.

2\. As a resident, I want to search communities by name, so that I can quickly find "Umoja Estate".

3\. As a resident, I want to view one community's details, so that I can decide if I want to join it.

4\. As a chairperson, I want to create a new community, so that residents can join it.

5\. As a member, I want to join a community, so that I can see its posts.

6\. As a member, I want to post an announcement in my community, so that others are informed.

7\. As a member, I want to comment on a post, so that I can ask questions.

8\. As an admin, I want to delete a community, so that I can remove closed groups.



\## 2. Roles

User: Can browse, search, create and join communities.

Admin: Can do everything a User can, plus delete any community.

Member: Inside a community, can view posts, create posts and comments.

Chairperson / Moderator: Can do everything a Member can, plus approve members, delete posts, manage settings.

Rule: One User can be a Member in one community and a Chairperson in another.



\## 3. Entities

1\. User - id, name, email, passwordHash, createdAt

2\. Community - id, name, description, type, createdAt

3\. Membership - id, userId, communityId, role, joinedAt

4\. Post - id, communityId, authorId, title, content, createdAt

5\. Comment - id, postId, authorId, content, createdAt

Relationships: One User has Many Memberships, Posts, Comments. One Community has Many Memberships, Posts. One Post has Many Comments.



\## 4. API



| Method | Endpoint | Description | Success |

| --- | --- | --- | --- |

| GET | /api/communities | List all communities, optional ?search= | 200 |

| GET | /api/communities/:id | Get one community by id | 200, 404 if missing |

| POST | /api/communities | Create a new community | 201 |

