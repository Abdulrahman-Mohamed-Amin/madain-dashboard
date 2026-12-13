import { Routes } from '@angular/router';
import { HelloComponent } from './features/dashboaord/hello/hello.component';
import { AddProjectsComponent } from './features/dashboaord/projects-archtecture/projects/add-projects/add-projects.component';
import { ShowProjectsComponent } from './features/dashboaord/projects-archtecture/projects/show-projects/show-projects.component';
import { EditProjectsComponent } from './features/dashboaord/projects-archtecture/projects/edit-projects/edit-projects.component';
import { AddServiceComponent } from './features/dashboaord/our-services/add-service/add-service.component';
import { ShowServicesComponent } from './features/dashboaord/our-services/show-services/show-services.component';
import { EditServiceComponent } from './features/dashboaord/our-services/edit-service/edit-service.component';
import { AddNewComponent } from './features/dashboaord/news/add-new/add-new.component';
import { ShowNewsComponent } from './features/dashboaord/news/show-news/show-news.component';
import { EditNewComponent } from './features/dashboaord/news/edit-new/edit-new.component';
import { DashComponent } from './features/dashboaord/dash/dash.component';
import { LoginComponent } from './features/login/login.component';
import { authGuard } from './core/gurades/auth.guard';
import { ProjectTypeComponent } from './features/dashboaord/projects-archtecture/project-type/project-type.component';
import { ProjectStatusComponent } from './features/dashboaord/projects-archtecture/project-status/project-status.component';
import { AddBuildingComponent } from './features/dashboaord/projects-archtecture/buildings/add-building/add-building.component';
import { EditBuildingComponent } from './features/dashboaord/projects-archtecture/buildings/edit-building/edit-building.component';
import { ShowBuildingsComponent } from './features/dashboaord/projects-archtecture/buildings/show-buildings/show-buildings.component';
import { ProjectdetilsComponent } from './features/dashboaord/projects-archtecture/projects/projectdetils/projectdetils.component';
import { AddUnitComponent } from './features/dashboaord/projects-archtecture/units/add-unit/add-unit.component';
import { EditUnitComponent } from './features/dashboaord/projects-archtecture/units/edit-unit/edit-unit.component';
import { PartnerComponent } from './features/dashboaord/partner/partner.component';

export const routes: Routes = [

    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },

    {
        path: "dashboard", component: DashComponent, canActivate: [authGuard], children: [
            { path: '', redirectTo: "hello", pathMatch: "full" },
            { path: 'hello', component: HelloComponent, data: { title: 'الرئيسية' } },
            { path: 'add_project', component: AddProjectsComponent, data: { title: 'إضافة مشروع', section: 'المشاريع' } },
            { path: 'show_projects', component: ShowProjectsComponent, data: { title: 'المشاريع' } },
            { path: 'edit_project/:id', component: EditProjectsComponent, data: { title: 'تعديل مشروع', section: 'المشاريع' } },
            { path: 'project_detils/:id', component: ProjectdetilsComponent, data: { title: 'تفاصيل المشروع', section: 'المشاريع' } },

            { path: 'add_service', component: AddServiceComponent, data: { title: 'إضافة خدمة', section: 'الخدمات' } },
            { path: 'show_services', component: ShowServicesComponent, data: { title: 'الخدمات' } },
            { path: 'edit_service/:id', component: EditServiceComponent, data: { title: 'تعديل خدمة', section: 'الخدمات' } },

            { path: 'add_new', component: AddNewComponent, data: { title: 'إضافة خبر', section: 'الأخبار' } },
            { path: 'show_news', component: ShowNewsComponent, data: { title: 'الأخبار' } },
            { path: 'edit_new/:id', component: EditNewComponent, data: { title: 'تعديل خبر', section: 'الأخبار' } },

            { path: 'project_type', component: ProjectTypeComponent, data: { title: 'أنواع المشاريع' } },
            { path: 'project_status', component: ProjectStatusComponent, data: { title: 'حالات المشاريع' } },

            { path: 'add_build/:id', component: AddBuildingComponent, data: { title: 'إضافة مبنى', section: 'المشاريع' } },
            { path: 'edit_build/:id', component: EditBuildingComponent, data: { title: 'تعديل مبنى', section: 'المشاريع' } },
            { path: 'show_buildings', component: ShowBuildingsComponent, data: { title: 'المباني', section: 'المشاريع' } },

            { path: 'add_unit/:id', component: AddUnitComponent, data: { title: 'إضافة وحدة', section: 'المشاريع' } },
            { path:'edit_unit/:unitId/:buildingId', component: EditUnitComponent, data: { title: 'تعديل وحدة', section: 'المشاريع' } },

            { path:'partner', component: PartnerComponent, data: { title: 'شركاء النجاح' } }


        ]
    },

];
