import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RequestNew } from './request-new';

describe('RequestNew', () => {
  it('displays the itemId input', async () => {
    await TestBed.configureTestingModule({
      imports: [RequestNew],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(RequestNew);
    fixture.componentRef.setInput('itemId', '5');
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('itemId: 5');
  });
});
