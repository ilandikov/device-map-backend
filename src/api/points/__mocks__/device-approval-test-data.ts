import { SQSRecord } from 'aws-lambda';
import { SQSRecordAttributes } from 'aws-lambda/trigger/sqs';

export const secondDeviceApprovalRecord: SQSRecord = {
    messageId: 'b563ba1c-ddda-4ed6-a5e7-87b87a8cb98c',
    receiptHandle:
        'AQEBXN7wTIq6forH9iLhVr1E82qgF3CzjkNQCrUqqbtZSupNv4O++Q7Q3cWj4NYDwz7B/KIiR97a/xdZ5iPAMP/w/tl+XlznA2yaXtq/55v7QUjD28g2w6ueWBYrZESGx6LNCBRdyKnv/5CvSnlYXleg3odC8EhpptSu04pZFkA/lMRrui5x8xmk9RkdFxTtSc+0zBSSkqGo/ZVW328ZHrFMCk2ja3+bTlyZBfF56k9gf2eEKvw6TGgQvgUvPZ9yukKTkIvszkuKv6Jb8nRfExYDY1r5Ad5kvQ0V4wCFa5vjTTUccfUTjYESWdHaDCwWM3AXKBZy6UXlgCVtgf+8oVQzODv2cG5vb3qhHb1+trutHzpHZgw6CTjU6E1Jq54FgS+5gZ2mmc8TLdMPlbez+v5FY5F1qS+bjI0OaNEZiZK8QMl49S7rGhtdbGx9eBt/BBQj',
    body: '{"version":"0","id":"6a991aee-84fa-90ee-839a-96816fdd361e","detail-type":"Event from aws:dynamodb","source":"Pipe betaT22FinikMapsDev-NlIvm2AotkcQ","account":"996818757183","time":"2025-03-22T06:28:41Z","region":"us-west-2","resources":[],"detail":{"eventID":"71e744da67c39fb9cbf7b1818df30177","eventName":"MODIFY","eventVersion":"1.1","eventSource":"aws:dynamodb","awsRegion":"us-west-2","dynamodb":{"ApproximateCreationDateTime":1742624920,"Keys":{"id":{"S":"1fec689e-80e4-4d24-930f-93a2c15daabb"}},"NewImage":{"createdDate":{"N":"1742624826788"},"approvals":{"N":"2"},"lastUpdate":{"N":"1742624920913"},"creatorID":{"S":"6c79b870-dda5-4fbf-95c8-51b900a39f28"},"location":{"M":{"lon":{"N":"8.860304"},"lat":{"N":"12.65432"}}},"id":{"S":"1fec689e-80e4-4d24-930f-93a2c15daabb"}},"OldImage":{"createdDate":{"N":"1742624826788"},"approvals":{"N":"1"},"lastUpdate":{"N":"1742624864387"},"creatorID":{"S":"6c79b870-dda5-4fbf-95c8-51b900a39f28"},"location":{"M":{"lon":{"N":"8.860304"},"lat":{"N":"12.65432"}}},"id":{"S":"1fec689e-80e4-4d24-930f-93a2c15daabb"}},"SequenceNumber":"733769800000000067916089905","SizeBytes":358,"StreamViewType":"NEW_AND_OLD_IMAGES"},"eventSourceARN":"arn:aws:dynamodb:us-west-2:996818757183:table/betaT22FinikMapsDevices/stream/2025-03-21T05:48:38.782"}}',
    attributes: {} as SQSRecordAttributes,
    messageAttributes: {},
    md5OfBody: '75a5b184b9304d0b484e396dafdf5d34',
    eventSource: 'aws:sqs',
    eventSourceARN: 'arn:aws:sqs:us-west-2:996818757183:betaT22DeviceApprovalEventsForApprovalAwardsQueue',
    awsRegion: 'us-west-2',
};
