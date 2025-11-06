import * as cdk from 'aws-cdk-lib';
import { Template } from 'aws-cdk-lib/assertions';
import { ApplicationStack, ApplicationStage } from '../lib/my-pipeline-stack';

describe('MyPipeline Application Tests', () => {
  test('Application Stack Resources Created', () => {
    const app = new cdk.App();
    const stack = new ApplicationStack(app, 'MyTestApplicationStack', {
      env: { account: '123456789012', region: 'us-east-1' }
    });
    const template = Template.fromStack(stack);

    // Verify S3 bucket is created
    template.hasResourceProperties('AWS::S3::Bucket', {
      WebsiteConfiguration: {
        IndexDocument: 'index.html',
        ErrorDocument: 'error.html'
      }
    });

    // Verify Lambda function is created
    template.hasResourceProperties('AWS::Lambda::Function', {
      Runtime: 'nodejs18.x',
      Handler: 'index.handler'
    });
  });

  test('Outputs are created', () => {
    const app = new cdk.App();
    const stack = new ApplicationStack(app, 'MyTestApplicationStack', {
      env: { account: '123456789012', region: 'us-east-1' }
    });
    const template = Template.fromStack(stack);

    // Check that outputs exist
    template.hasOutput('BucketWebsiteURL', {});
    template.hasOutput('LambdaFunctionArn', {});
  });

  test('Application Stage Contains Stack', () => {
    const app = new cdk.App();
    const stage = new ApplicationStage(app, 'TestStage', {
      env: { account: '123456789012', region: 'us-east-1' }
    });

    // Verify the stage contains the application stack
    expect(stage.node.children).toHaveLength(1);
    expect(stage.node.children[0].constructor.name).toBe('ApplicationStack');
  });

  test('S3 Bucket Has Correct Configuration', () => {
    const app = new cdk.App();
    const stack = new ApplicationStack(app, 'MyTestApplicationStack', {
      env: { account: '123456789012', region: 'us-east-1' }
    });
    const template = Template.fromStack(stack);

    // Verify bucket has correct name and website configuration
    template.hasResourceProperties('AWS::S3::Bucket', {
      BucketName: 'my-website-123456789012-us-east-1',
      WebsiteConfiguration: {
        IndexDocument: 'index.html',
        ErrorDocument: 'error.html'
      }
    });

    // Verify bucket has public access block configuration
    template.hasResourceProperties('AWS::S3::Bucket', {
      PublicAccessBlockConfiguration: {
        BlockPublicAcls: true,
        IgnorePublicAcls: true
      }
    });
  });
});
