# End-to-End CI/CD Pipeline: Jenkins, Docker, Kubernetes, AWS

A CI/CD pipeline where every GitHub push is built, containerized, pushed to Docker Hub and deployed to a Kubernetes (k3s) cluster on AWS EC2 by Jenkins. A failed deployment is rolled back automatically.

## Architecture
GitHub → Jenkins (Poll SCM) → Docker build → Docker Hub → Kubernetes (k3s) on EC2

## Tech Stack
Jenkins, Docker, Docker Hub, Kubernetes (k3s), AWS EC2 (Amazon Linux), Node.js, Bootstrap, Git, GitHub

## Pipeline Stages
1. **Build**: builds the Docker image, tagged with the build number and `latest`
2. **Push**: pushes the image to Docker Hub (credentials stored in Jenkins)
3. **Deploy to Kubernetes**: applies manifests, updates the image, waits for the rollout
4. **Rollback**: if the rollout fails, the `post failure` step runs `kubectl rollout undo`

## Kubernetes Setup
- Deployment with 2 replicas, readiness probe (`/health`) and resource limits
- NodePort service exposing the app on port 30080

## Screenshots
![Stage View](screenshots/01-jenkins-stage-view.png)
![Auto Trigger](screenshots/02-auto-trigger.png)
![Docker Hub](screenshots/03-dockerhub-image.png)
![App Page](screenshots/04-app-page.png)
![Pods](screenshots/05-kubectl-pods.png)
![Rollback Console](screenshots/06-rollback-console.png)
![Failed Build](screenshots/07-failed-build.png)
![Rollout History](screenshots/08-rollout-history.png)
![Recovered Build](screenshots/09-recovered-build.png)

## Rollback Test
Pushed a broken release. The new pods failed the readiness check, the rollout timed out, the pipeline failed and Jenkins rolled back to the previous version. The site stayed online. After reverting the commit, the pipeline went green again.

## What I Learned
- Writing a declarative Jenkinsfile and using Jenkins credentials safely
- Docker image build and push in a pipeline
- Kubernetes Deployments, Services, readiness probes and rollbacks
- Debugging pipeline failures (Docker permissions, Java version, k3s kubeconfig)

## Next Steps
- Blue-Green deployment
- Email/Slack notifications
- GitHub webhook trigger instead of polling

**Author:** Lokendra Pandit
