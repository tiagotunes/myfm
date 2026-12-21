import { Test, TestingModule } from '@nestjs/testing';
import { AppModule } from './app.module.js';

describe('AppModule', () => {
  let module: TestingModule;

  beforeAll(async () => {
    module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
  });

  afterAll(async () => {
    await module.close();
  });

  it('should compile successfully', () => {
    expect(module).toBeDefined();
  });
});
