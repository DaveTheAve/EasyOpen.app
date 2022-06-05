import { Test, TestingModule } from '@nestjs/testing';
import { LinkListsService } from './link-lists.service';

describe('LinkListsService', () => {
  let service: LinkListsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LinkListsService],
    }).compile();

    service = module.get<LinkListsService>(LinkListsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
