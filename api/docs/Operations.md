# Application Operations
*This operations playbook is required to be filled out for all services on on-call support. It should contain all the information a developer on-call would need to effectively troubleshoot and operate the service.
REMOVE THIS SECTION*

## Useful Links
|Description|Links|
|-|-|
|Cloud Project|*FILL IN HERE - Provide a link to the relevant cloud project - OR REMOVE IF N/A*|
|Logs|*FILL IN HERE - Provide a link to relevant logs - OR REMOVE IF N/A*|
|Dashboards|*FILL IN HERE - Provide a link to relevant dashboards - OR REMOVE IF N/A*|
|Slack Alert Channel|*FILL IN HERE - Provide a link to the alerting channel in Slack - OR REMOVE IF N/A*|

## How to restart the service
- *Describe the steps to safely restart the service.*
- *Include important things to consider, such as situations when e.g. restarting a service may make things worse.*
- *REMOVE THIS SECTION*

Example:

It should always be safe to restart the service any time.
It should be the first step taken when trying to fix e.g. failing Cloud Run containers or database connectivity issues.

1. Go to the GCP project
2. Navigate to Cloud Run
3. Select the relevant service
4. Click "Edit and deploy new revision"
5. Select the latest image (should be the default) and Deploy
6. Monitor the service to ensure it becomes healthy

## How to deploy the service
- *Describe the steps to safely deploy the service.*
- *Include important things to consider, such as situations when e.g. deploying a new version may cause downtime.*
- *REMOVE THIS SECTION*

Example:

It should always be safe to deploy a new version of the service, but it is recommended to do so during low traffic hours to minimize potential impact on users.

1. Push a commit to the main branch
2. Ensure the CI/CD pipeline runs successfully and deploys the new version to Cloud Run

## How to rollback the service
- *Describe the steps to safely rollback the service to a previous version.*
- *Include important things to consider, such as situations when e.g. rolling back may cause downtime or data loss.*
- *REMOVE THIS SECTION*

Example:

Rolling back to a previous version should be done with caution, especially if there have been database schema changes or other breaking changes in the new version.
Always ensure that you have a backup of the database before performing a rollback.

1. Run the script `scripts/rollback.sh` that automatically handles the rollback the previous Cloud Run revision for all Cloud Run services related to this application.
2. Monitor the service to ensure it becomes healthy
