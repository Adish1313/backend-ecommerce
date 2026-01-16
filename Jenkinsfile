pipeline {
    agent any

    environment {
        REGISTRY = "${params.REGISTRY}"
        IMAGE_NAME = "${params.IMAGE_NAME}"
        DOCKER_USER = "${params.DOCKER_USER}"
        DOCKER_PASSWORD = "${params.DOCKER_PASSWORD}"
        DEPLOYMENT = "${params.DEPLOYMENT}"
        NAMESPACE = "${params.NAMESPACE}"

    }

    stages {
        stage('Setup Environment Variables') {
            steps {
                script {
                    def commitId = sh(script: 'git log -1 --pretty=%h', returnStdout: true).trim()
                    if (!commitId) {
                        error "Failed to retrieve commit ID. Ensure you are in the correct Git directory."
                    }
                    env.IMAGE_TAG = commitId
                }
            }
        }

        stage('Docker Login') {
            steps {
                echo 'Logging into Docker registry...'
                script {
                    sh """
                    echo "${DOCKER_PASSWORD}" | docker login ${REGISTRY} -u "${DOCKER_USER}" --password-stdin
                    """
                }
            }
        }
        stage('Building Image') {
            steps {
                echo 'Building Docker image...'
                script {
                 def   dockerImage = docker.build("${REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}", "--no-cache .")
                }
            }
        }
        stage('Create Frontend .env File') {
            steps {
                script {
                    if (params.FRONTEND_ENV?.trim()) {
                        writeFile file: '.env', text: params.FRONTEND_ENV
                        sh 'cat .env'
                    } else {
                        echo "FRONTEND_ENV is empty — skipping .env file creation."
                    }
                }
            }
        }

        stage('Pushing Docker Image') {
            steps {
                echo 'Pushing Docker image to registry...'
                script {
                    sh """
                    docker push ${REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG}
                    """
                }
            }
        }

        stage('Updating Kubernetes Deployment') {
            steps {
                echo 'Updating Kubernetes deployment...'
                withCredentials([file(credentialsId: 'dev-qpl', variable: 'KUBECONFIG_FILE')]) {
                    sh '''
                    export KUBECONFIG="$KUBECONFIG_FILE"

                    kubectl set image deployment/${DEPLOYMENT} ${DEPLOYMENT}=${REGISTRY}/${IMAGE_NAME}:${IMAGE_TAG} --namespace ${NAMESPACE}
                    '''
                }
            }
        }
    }

    post {
        always {
            echo "Cleaning up Docker resources..."
            sh 'docker system prune -f || true'
        }
        success {
            echo "Build and deployment completed successfully!"
        }
        failure {
            echo "Build or deployment failed. Check logs for details."
        }
    }
}
