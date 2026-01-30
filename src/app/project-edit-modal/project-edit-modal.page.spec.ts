import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectEditModalPage } from './project-edit-modal.page';

describe('ProjectEditModalPage', () => {
  let component: ProjectEditModalPage;
  let fixture: ComponentFixture<ProjectEditModalPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ProjectEditModalPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
