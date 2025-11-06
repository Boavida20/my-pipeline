import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { GitHubWorkflow, AwsCredentials } from 'cdk-pipelines-github';
import { ShellStep } from 'aws-cdk-lib/pipelines';

export class MyPipelineStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Create a GitHub-based CI/CD pipeline
    const pipeline = new GitHubWorkflow(this, 'Pipeline', {
      synth: new ShellStep('Synth', {
        commands: [
          'npm ci',
          'npm run build',
          'npm run test',
          'npx cdk synth'
        ],
      }),
      awsCreds: AwsCredentials.fromGitHubSecrets(),
    });

    // Create application stage
    const appStage = new ApplicationStage(this, 'Application', {
      env: props?.env,
    });

    // Add the application stage to the pipeline
    pipeline.addStage(appStage);
  }
}

// Application stage that contains your application stacks
export class ApplicationStage extends cdk.Stage {
  constructor(scope: Construct, id: string, props?: cdk.StageProps) {
    super(scope, id, props);

    // Add your application stacks here
    new ApplicationStack(this, 'ApplicationStack', {
      env: props?.env,
    });
  }
}

// Example application stack - replace with your actual resources
export class ApplicationStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Example: S3 bucket for static website hosting
    const bucket = new cdk.aws_s3.Bucket(this, 'WebsiteBucket', {
      bucketName: `my-website-${cdk.Stack.of(this).account}-${cdk.Stack.of(this).region}`,
      websiteIndexDocument: 'index.html',
      websiteErrorDocument: 'error.html',
      publicReadAccess: true,
      blockPublicAccess: cdk.aws_s3.BlockPublicAccess.BLOCK_ACLS,
      removalPolicy: cdk.RemovalPolicy.DESTROY, // For demo purposes
    });

    // Example: Lambda function
    const helloFunction = new cdk.aws_lambda.Function(this, 'HelloFunction', {
      runtime: cdk.aws_lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      code: cdk.aws_lambda.Code.fromInline(`
        exports.handler = async (event) => {
          return {
            statusCode: 200,
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              message: 'Hello from Lambda!',
              timestamp: new Date().toISOString(),
            }),
          };
        };
      `),
    });

    // Output the bucket website URL
    new cdk.CfnOutput(this, 'BucketWebsiteURL', {
      value: bucket.bucketWebsiteUrl,
      description: 'Website URL',
    });

    // Output the Lambda function ARN
    new cdk.CfnOutput(this, 'LambdaFunctionArn', {
      value: helloFunction.functionArn,
      description: 'Lambda Function ARN',
    });
  }
}
