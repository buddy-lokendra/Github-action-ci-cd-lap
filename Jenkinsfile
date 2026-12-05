pipeline {
  agent any
  environment { IMAGE = "<tumhara-dockerhub-username>/node-cicd" }
  stages {
    stage('Build') {
      steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .' }
    }
    stage('Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub', usernameVariable: 'U', passwordVariable: 'P')]) {
          sh 'echo $P | docker login -u $U --password-stdin'
          sh 'docker push $IMAGE:$BUILD_NUMBER && docker push $IMAGE:latest'
        }
      }
    }
    stage('Deploy') {
      steps { sh 'docker rm -f app || true; docker run -d --name app -p 80:3000 $IMAGE:latest' }
    }
  }
}
