import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewProjectFormPage } from './new-project-form.page';

describe('NewProjectFormPage', () => {
  let component: NewProjectFormPage;
  let fixture: ComponentFixture<NewProjectFormPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NewProjectFormPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
