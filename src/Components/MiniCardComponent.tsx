import { useEffect, useState } from "react";
import type { Address } from "../utils/custom-types";
import styles from '../styles/miniCard.module.scss';

interface MiniCardProps {
    address: Address,
    onClick2Remove: () => void,
    onAddressChange: (newAddress: Address) => void
}

const MiniCard = ({ address, onClick2Remove, onAddressChange }: MiniCardProps) => {

    const [street, setStreet] = useState<string>(address.street);
    const [city, setCity] = useState<string>(address.city);
    const [zipcode, setZipcode] = useState<string>(address.zipcode);

    useEffect(() => {
        if (!street || !city || !zipcode) {
            console.warn('Address fields cannot be empty');
            return;
        }

        const newAddress = { ...address, street, city, zipcode };
        onAddressChange(newAddress);
    }, [city, street, zipcode]);

    
    const handleAddressChange = (field: keyof Address, value: string) => {
        switch (field) {
            case 'street':
                setStreet(value);
                break;
            case 'city':
                setCity(value);
                break;
            case 'zipcode':
                setZipcode(value);
                break;
        }
    };


    return (
        <div className={styles.miniCard}>
            Street: <input
                type="text"
                value={street}
                onChange={e => {
                    setStreet(e.target.value);
                    handleAddressChange('street', e.target.value);
                }}
            /> <br /> <br />
            City: <input
                type="text"
                value={city}
                onChange={e => {
                    setCity(e.target.value);
                    handleAddressChange('city', e.target.value);
                }}
            /> <br /> <br />
            Zip Code: <input
                type="text"
                value={zipcode}
                onChange={e => {
                    setZipcode(e.target.value);
                    handleAddressChange('zipcode', e.target.value);
                }}
            /> <br /> <br />
            <input type="button" value="Close" onClick={onClick2Remove} />
        </div>
    )
}

export default MiniCard;
