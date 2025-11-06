#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { MyPipelineStack } from '../lib/my-pipeline-stack';

const app = new cdk.App();

// Use explicit account ID and region for GitHub Actions
// In GitHub Actions, CDK_DEFAULT_ACCOUNT might not be available
const account = process.env.CDK_DEFAULT_ACCOUNT || '644271348208'; // Your AWS account ID
const region = process.env.CDK_DEFAULT_REGION || 'us-east-1';

new MyPipelineStack(app, 'MyPipelineStack', {
  env: {
    account: account,
    region: region,
  },
});

app.synth();
