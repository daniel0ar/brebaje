## Add open ceremony display on frontend home page

Backend (2 files):

- ceremonies.controller.ts — GET /ceremonies now accepts an optional ?state=<CeremonyState> query param, documented in Swagger
- ceremonies.service.ts — findAll() accepts optional state and passes a where clause to Sequelize when provided

Frontend (7 files):

- app/types.ts — Ceremony interface updated to match backend fields (description, state, start_date, end_date, type, penalty, authProviders, projectId)
- app/lib/api/ceremonies.ts — New API client with findAll(state?) and findOne(id), following the same pattern as projects.ts
- app/hooks/useGetCeremonies.tsx — Replaced mock with real API; useGetOpenCeremonies calls ?state=OPENED, useGetClosedCeremonies calls ?state=CLOSED
- app/hooks/useGetCeremonyById.tsx — Replaced mock with real API call
- app/sections/homepage/CeremoniesSection.tsx — Maps ceremony.description → title prop, converts start_date/end_date timestamps to Date objects
- app/ceremonies/[slug]/page.tsx — Uses state === 'OPENED' for chip, description for heading, timestamp fields for dates
- app/components/CeremonyCard.tsx — Made title optional to accommodate description being optional on the backend model
