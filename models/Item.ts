import mongoose, { Schema, model, Document, Model } from 'mongoose';

interface IItem extends Document {
    name: string;
    description: string;
    createdAt: Date;
}

const itemSchema = new Schema<IItem>({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const Item: Model<IItem> = mongoose.models.Item || model<IItem>('Item', itemSchema);

export default Item;