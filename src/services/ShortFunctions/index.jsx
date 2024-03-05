import { IMAGE_BASE_URL } from '../../constants/DataConstants';

// To set <img src='' alt=''> Tag 'src' attribute value
export const ImagePath = (image_path) => IMAGE_BASE_URL + image_path.substring(7);

// To convert string to HTML
export const StringToHTML = (str) => <div dangerouslySetInnerHTML={{ __html: str }} />;

export const ImageComponent = () => <img src="/assets/img/logo2.png" alt="" />;