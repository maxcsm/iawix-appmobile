import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChooseNewprojectPage } from './choose-newproject.page';

describe('ChooseNewprojectPage', () => {
  let component: ChooseNewprojectPage;
  let fixture: ComponentFixture<ChooseNewprojectPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ChooseNewprojectPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
