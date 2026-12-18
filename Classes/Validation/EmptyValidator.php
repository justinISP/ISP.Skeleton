<?php
namespace ISP\Skeleton\Validation;

use Neos\Flow\Annotations as Flow;
use Neos\Flow\Validation\Validator\AbstractValidator;

/**
 * A validator for checking value is empty
 */
class EmptyValidator extends AbstractValidator {

    /**
     * Check if the given value is empty
     *
     * @param mixes $value
     * @return void
     */
    protected function isValid($value) {

        if ($value !== null) {
            $this->addError('Spam detected', 1512760555);
        }

    }
}