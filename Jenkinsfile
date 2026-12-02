pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)
        skipStagesAfterUnstable()
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timeout(time: 20, unit: 'MINUTES')
    }

    triggers {
        githubPush()
    }

    environment {
        APP_NAME = 'advocacia-redatha-frontend'
        PROD_IMAGE_TAG = "prod-${env.BUILD_NUMBER}"
        COMPOSE_PROJECT_DIR = "${env.ADVOCACIA_DEVOPS_DIR}"
        VITE_API_BASE_URL = '/api'
    }

    stages {
        stage('Checkout') {
            steps {
                script {
                    def source = checkout scm
                    if (!(source.GIT_BRANCH in ['origin/main', 'main'])) {
                        error('Esta pipeline permite apenas a branch main.')
                    }
                }
                sh 'git log -1 --oneline'
            }
        }

        stage('NPM Install e Build') {
            agent {
                docker {
                    image 'node:22-alpine'
                    args '-v advocacia-redatha-npm-cache:/root/.npm'
                    reuseNode true
                }
            }
            steps {
                sh 'npm ci'
                sh 'npm run build'
            }
        }

        stage('Archive Frontend') {
            steps {
                archiveArtifacts artifacts: 'dist/**/*', fingerprint: true
            }
        }

        stage('Docker Build') {
            steps {
                sh '''
                    set -eu
                    test -s dist/index.html
                    docker build \
                        -t "$APP_NAME:$PROD_IMAGE_TAG" \
                        -t "$APP_NAME:prod-latest" \
                        -t "$APP_NAME:latest" .
                '''
            }
        }

        stage('Deploy Local Frontend') {
            steps {
                sh '''
                    FRONTEND_IMAGE_TAG="$PROD_IMAGE_TAG" docker compose \
                        --project-directory "$COMPOSE_PROJECT_DIR" \
                        -f "$COMPOSE_PROJECT_DIR/compose.yaml" \
                        up -d --no-build --no-deps frontend
                '''
            }
        }
    }

    post {
        failure { echo 'Pipeline FAILED. As etapas seguintes foram interrompidas.' }
        success { echo 'Pipeline SUCCESS.' }
        always { cleanWs() }
    }
}
