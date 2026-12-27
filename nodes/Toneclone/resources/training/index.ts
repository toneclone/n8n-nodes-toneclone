import type { INodeProperties } from 'n8n-workflow';

export const trainingDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['training'],
			},
		},
		options: [
			{
				name: 'Upload Text',
				value: 'uploadText',
				action: 'Upload text for training',
				description: 'Upload text content for persona training',
			},
			{
				name: 'Upload File',
				value: 'uploadFile',
				action: 'Upload file for training',
				description: 'Upload binary files (documents, text files, etc.)',
			},
		],
		default: 'uploadText',
	},
	{
		displayName: 'Persona Name or ID',
		name: 'personaId',
		type: 'options',
		required: true,
		typeOptions: {
			loadOptionsMethod: 'getPersonas',
		},
		displayOptions: {
			show: {
				resource: ['training'],
			},
		},
		default: '',
		description: 'Select the persona to train with this content (built-in personas cannot be trained). Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	},
	{
		displayName: 'Content',
		name: 'content',
		type: 'string',
		required: true,
		typeOptions: {
			rows: 5,
		},
		displayOptions: {
			show: {
				resource: ['training'],
				operation: ['uploadText'],
			},
		},
		default: '',
		description: 'The text content to upload for training',
		placeholder: 'Enter the text content you want to use for training your persona...',
	},
	{
		displayName: 'Filename',
		name: 'filename',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['training'],
				operation: ['uploadText'],
			},
		},
		default: '',
		description: 'Name for the training file',
		placeholder: 'my-training-content',
	},
	{
		displayName: 'Input Binary Field',
		name: 'binaryProperty',
		type: 'string',
		required: true,
		displayOptions: {
			show: {
				resource: ['training'],
				operation: ['uploadFile'],
			},
		},
		default: 'data',
		description: 'The name of the input binary field containing the file to upload',
	},
];
