import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserEmpruntComponent } from './user-emprunt.component';

describe('UserEmpruntComponent', () => {
  let component: UserEmpruntComponent;
  let fixture: ComponentFixture<UserEmpruntComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserEmpruntComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UserEmpruntComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
