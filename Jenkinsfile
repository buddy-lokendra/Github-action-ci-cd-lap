pipeline {
  agent any
  environment {
    IMAGE = "lokendrapandit22/node-cicd"
    KUBECONFIG = "/var/lib/jenkins/.kube/config"
  }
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
    stage('Deploy to Kubernetes') {
      steps {
        sh '''
          kubectl apply -f k8s/
          kubectl set image deployment/node-app node-app=$IMAGE:$BUILD_NUMBER
          kubectl rollout status deployment/node-app --timeout=120s
        '''
      }
    }
  }
  post {
    failure { sh 'kubectl rollout undo deployment/node-app || true' }
  }
}
